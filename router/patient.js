const express = require('express');
const router = express.Router();

let patients = [
    { p_id: 1, P_name: "anu", age: 59, Ph_No: 435695676819 },
    { p_id: 2, P_name: "priya", age: 69, Ph_No: 43565876819 },
    // { p_id: 3, P_name: "ram", age: 79, Ph_No: 43567676819 }
];

// Get all patients
router.get('/', (req, res) => {
    res.json(patients);
});

// Update multiple patients
router.put('/', (req, res) => {
    const updates = req.body; // Expecting array of updates: [{ p_id: 1, P_name: "newName" }, ...]

    patients = patients.map(patient => {
        const update = updates.find(u => u.p_id === patient.p_id);
        if (update) {
            return { ...patient, ...update }; // Merge update fields
        }
        return patient;
    });

    res.json({
        message: "Patients updated successfully",
        patients
    });
});

module.exports = router;

