const vaccineSchedules = require("../config/vaccineSchedules");

const calculateNextDueDate = (vaccine, currentDose, dateOfBirth) => {

    const schedule = vaccineSchedules[vaccine];

    if (!schedule) {
        return null;
    }

    // Find the next dose after the current dose
    const nextDose = schedule.find(
        item => item.dose > currentDose
    );

    // No next dose exists
    if (!nextDose) {
        return null;
    }

    const dueDate = new Date(dateOfBirth);

    if (nextDose.dueAtWeeks) {
        dueDate.setDate(
            dueDate.getDate() + (nextDose.dueAtWeeks * 7)
        );
    }

    if (nextDose.dueAtMonths) {
        dueDate.setMonth(
            dueDate.getMonth() + nextDose.dueAtMonths
        );
    }

    if (nextDose.dueAtYears) {
        dueDate.setFullYear(
            dueDate.getFullYear() + nextDose.dueAtYears
        );
    }

    return dueDate;
};

module.exports = calculateNextDueDate;