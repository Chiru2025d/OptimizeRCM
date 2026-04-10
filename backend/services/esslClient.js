let zklibFactory = null;

const MOCK_LOGS = [
  { userId: 'EMP001', name: 'Arjun Sharma', timestamp: '2026-04-10T09:02:00+05:30', type: 'checkin', method: 'Fingerprint' },
  { userId: 'EMP002', name: 'Priya Nair', timestamp: '2026-04-10T08:55:00+05:30', type: 'checkin', method: 'Face ID' },
  { userId: 'EMP002', name: 'Priya Nair', timestamp: '2026-04-10T17:00:00+05:30', type: 'checkout', method: 'Face ID' },
];

function fmtTime(isoTimestamp) {
  return new Date(isoTimestamp).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

function mapEsslLogToAttendance(log) {
  return {
    empId: log.userId,
    name: log.name || `Employee ${log.userId}`,
    checkIn: log.type === 'checkin' ? fmtTime(log.timestamp) : null,
    checkOut: log.type === 'checkout' ? fmtTime(log.timestamp) : null,
    breaks: [],
    status: 'Present',
    method: log.method || 'ESSL',
  };
}

class EsslClient {
  constructor() {
    this.connected = false;
    this.lastSyncAt = null;
    this.lastFetchCount = 0;
    this.deviceInfo = null;
    this.config = {
      ip: '',
      port: 4370,
      machineNo: 1,
      timezone: 'Asia/Kolkata',
      mode: 'mock',
    };
    this.zk = null;
  }

  async loadLibrary() {
    if (zklibFactory) return zklibFactory;

    try {
      const lib = await import('node-zklib');
      zklibFactory = lib.default || lib;
      return zklibFactory;
    } catch {
      zklibFactory = null;
      return null;
    }
  }

  setConfig(config = {}) {
    this.config = {
      ...this.config,
      ...config,
    };
  }

  getStatus() {
    return {
      connected: this.connected,
      mode: this.config.mode,
      config: this.config,
      lastSyncAt: this.lastSyncAt,
      lastFetchCount: this.lastFetchCount,
      deviceInfo: this.deviceInfo,
    };
  }

  async connect() {
    if (this.config.mode === 'mock') {
      this.connected = true;
      this.deviceInfo = {
        machineName: 'ESSL Mock Device',
        serialNumber: 'MOCK-ESSL-001',
        platform: 'Mock ZKTeco',
      };
      return this.getStatus();
    }

    const ZKLib = await this.loadLibrary();
    if (!ZKLib) {
      throw new Error('node-zklib library is not installed. Install it with npm install node-zklib, or use mock mode.');
    }

    this.zk = new ZKLib(this.config.ip, this.config.port, 10000, 4000);
    await this.zk.createSocket();

    const info = await this.zk.getInfo();
    this.connected = true;
    this.deviceInfo = {
      machineName: info?.deviceName || 'ESSL Device',
      serialNumber: info?.serialNumber || 'N/A',
      platform: info?.platform || 'ZKTeco',
    };

    return this.getStatus();
  }

  async disconnect() {
    if (this.zk) {
      try {
        await this.zk.disconnect();
      } catch {
        // Ignore disconnect errors
      }
    }

    this.connected = false;
    this.zk = null;
    return this.getStatus();
  }

  async pullLogs() {
    if (!this.connected) {
      throw new Error('ESSL machine is not connected');
    }

    if (this.config.mode === 'mock') {
      this.lastFetchCount = MOCK_LOGS.length;
      return MOCK_LOGS;
    }

    const result = await this.zk.getAttendances();
    const logs = (result?.data || []).map((item) => ({
      userId: item.deviceUserId || String(item.userSn),
      name: item.name || `Employee ${item.userSn}`,
      timestamp: item.recordTime,
      type: item.type === 1 ? 'checkout' : 'checkin',
      method: 'ESSL',
    }));

    this.lastFetchCount = logs.length;
    return logs;
  }

  async syncAttendance(upsertAttendanceRecords) {
    const logs = await this.pullLogs();
    const mapped = logs.map(mapEsslLogToAttendance);
    upsertAttendanceRecords(mapped);
    this.lastSyncAt = new Date().toISOString();

    return {
      synced: mapped.length,
      lastSyncAt: this.lastSyncAt,
    };
  }
}

const esslClient = new EsslClient();

export default esslClient;
