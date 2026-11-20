const calculateNextDoseStatus = (nextDueDate) => {

    // No next dose means vaccination schedule is complete
    if (!nextDueDate) {
        return "Completed";
    }

    const today = new Date();
    const dueDate = new Date(nextDueDate);

    if (dueDate < today) {
        return "Overdue";
    }

    return "Upcoming";
};

module.exports = calculateNextDoseStatus;