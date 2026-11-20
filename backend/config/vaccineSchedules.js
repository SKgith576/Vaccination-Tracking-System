const vaccineSchedules = {

    BCG: [
        {
            dose: 1,
            dueAt: "birth"
        }
    ],

    "Hepatitis B": [
        {
            dose: 1,
            dueAt: "birth"
        }
    ],

    OPV: [
        {
            dose: 0,
            dueAt: "birth"
        },
        {
            dose: 1,
            dueAtWeeks: 6
        },
        {
            dose: 2,
            dueAtWeeks: 10
        },
        {
            dose: 3,
            dueAtWeeks: 14
        },
        {
            dose: 4,
            dueAtMonths: 16
        }
    ],

    Pentavalent: [
        {
            dose: 1,
            dueAtWeeks: 6
        },
        {
            dose: 2,
            dueAtWeeks: 10
        },
        {
            dose: 3,
            dueAtWeeks: 14
        }
    ],

    IPV: [
        {
            dose: 1,
            dueAtWeeks: 6
        },
        {
            dose: 2,
            dueAtWeeks: 14
        }
    ],

    Rotavirus: [
        {
            dose: 1,
            dueAtWeeks: 6
        },
        {
            dose: 2,
            dueAtWeeks: 10
        },
        {
            dose: 3,
            dueAtWeeks: 14
        }
    ],

    PCV: [
        {
            dose: 1,
            dueAtWeeks: 6
        },
        {
            dose: 2,
            dueAtWeeks: 14
        },
        {
            dose: 3,
            dueAtMonths: 9
        }
    ],

    MR: [
        {
            dose: 1,
            dueAtMonths: 9
        },
        {
            dose: 2,
            dueAtMonths: 16
        }
    ],

    DPT: [
        {
            dose: 1,
            dueAtMonths: 16
        },
        {
            dose: 2,
            dueAtYears: 5
        }
    ],

    Td: [
        {
            dose: 1,
            dueAtYears: 10
        },
        {
            dose: 2,
            dueAtYears: 16
        }
    ]

};

module.exports = vaccineSchedules;