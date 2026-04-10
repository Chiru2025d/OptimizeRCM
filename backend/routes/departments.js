import express from 'express';

const router = express.Router();

let departments = [
  { id: 'D1', name: 'Engineering', head: 'Arjun Sharma', headId: 'EMP001', desc: 'Product dev & QA', loc: 'Floor 3', color: 0, status: 'Active' },
  { id: 'D2', name: 'HR', head: 'Priya Nair', headId: 'EMP002', desc: 'Recruitment & relations', loc: 'Floor 1', color: 1, status: 'Active' },
  { id: 'D3', name: 'Finance', head: 'Rohan Mehta', headId: 'EMP003', desc: 'Accounting & payroll', loc: 'Floor 2', color: 2, status: 'Active' }
];

// GET all departments
router.get('/', (req, res) => {
  res.json({
    success: true,
    count: departments.length,
    data: departments
  });
});

// GET department by ID
router.get('/:id', (req, res) => {
  const dept = departments.find(d => d.id === req.params.id);
  if (!dept) {
    return res.status(404).json({ success: false, message: 'Department not found' });
  }
  res.json({ success: true, data: dept });
});

// POST create department
router.post('/', (req, res) => {
  const { name, head, headId, desc, loc, color, status } = req.body;

  if (!name) {
    return res.status(400).json({ success: false, message: 'Department name required' });
  }

  const newDept = {
    id: `D${departments.length + 1}`,
    name,
    head,
    headId,
    desc,
    loc,
    color: Number.isInteger(color) ? color : departments.length % 6,
    status: status || 'Active'
  };

  departments.push(newDept);
  res.status(201).json({ success: true, data: newDept, message: 'Department created' });
});

// PUT update department
router.put('/:id', (req, res) => {
  const dept = departments.find(d => d.id === req.params.id);
  if (!dept) {
    return res.status(404).json({ success: false, message: 'Department not found' });
  }

  Object.assign(dept, req.body);
  res.json({ success: true, data: dept, message: 'Department updated' });
});

// DELETE department
router.delete('/:id', (req, res) => {
  const index = departments.findIndex(d => d.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Department not found' });
  }

  const deleted = departments.splice(index, 1);
  res.json({ success: true, message: 'Department deleted', data: deleted[0] });
});

export default router;
