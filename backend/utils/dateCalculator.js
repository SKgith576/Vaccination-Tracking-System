
const vaccineSchedules = require("../config/vaccineSchedules");

// Add months without accidentally overflowing into another month.
function addMonths(date, months) {
    const result = new Date(date);
    const originalDay = result.getUTCDate();

    result.setUTCDate(1);
    result.setUTCMonth(result.getUTCMonth() + months);

    const lastDay = new Date(Date.UTC(
        result.getUTCFullYear(),
        result.getUTCMonth() + 1,
        0
    )).getUTCDate();

    result.setUTCDate(Math.min(originalDay, lastDay));

    return result;
}

// Calculate when a dose is scheduled relative to date of birth.
function getScheduledDate(dateOfBirth, doseSchedule) {
    const date = new Date(dateOfBirth);

    if (Number.isNaN(date.getTime())) {
        return null;
    }

    if (doseSchedule.dueAt === "birth") {
        return date;
    }

    if (Number.isFinite(doseSchedule.dueAtWeeks)) {
        date.setUTCDate(
            date.getUTCDate() + doseSchedule.dueAtWeeks * 7
        );
        return date;
    }

    if (Number.isFinite(doseSchedule.dueAtMonths)) {
        return addMonths(date, doseSchedule.dueAtMonths);
    }

    if (Number.isFinite(doseSchedule.dueAtYears)) {
        return addMonths(date, doseSchedule.dueAtYears * 12);
    }

    return null;
}

// Calculate the next dose date from the actual vaccination date.
function calculateNextDueDate(
    vaccine,
    currentDose,
    dateOfBirth,
    vaccinationDate
) {
    const schedule = vaccineSchedules[vaccine];

    // COVID-19 vaccines and unsupported vaccines have no
    // automatic due-date calculation.
    if (!schedule) {
        return null;
    }

    const currentDoseSchedule = schedule.find(
        item => Number(item.dose) === Number(currentDose)
    );

    const nextDoseSchedule = schedule.find(
        item => Number(item.dose) > Number(currentDose)
    );

    // No configured current or subsequent dose.
    if (!currentDoseSchedule || !nextDoseSchedule) {
        return null;
    }

    const birthDate = new Date(dateOfBirth);
    const administeredDate = new Date(vaccinationDate);

    if (
        Number.isNaN(birthDate.getTime()) ||
        Number.isNaN(administeredDate.getTime())
    ) {
        return null;
    }

    const currentScheduledDate = getScheduledDate(
        birthDate,
        currentDoseSchedule
    );

    const nextScheduledDate = getScheduledDate(
        birthDate,
        nextDoseSchedule
    );

    if (!currentScheduledDate || !nextScheduledDate) {
        return null;
    }

    // Find the interval between the scheduled doses.
    const interval = nextScheduledDate.getTime()
        - currentScheduledDate.getTime();

    if (interval <= 0) {
        return null;
    }

    // Apply that interval to the actual vaccination date.
    return new Date(administeredDate.getTime() + interval);
}

module.exports = calculateNextDueDate;
