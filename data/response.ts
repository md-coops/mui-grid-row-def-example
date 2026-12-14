export const response = {
  columns: [
    {
      id: "month",
      groupId: "DATETIME",
    },
    {
      id: "year",
      groupId: "DATETIME",
    },
    {
      id: "day",
      groupId: "DATETIME",
    },
    {
      id: "fname",
      groupId: "INFO",
    },
    {
      id: "lanme",
      groupId: "INFO",
    },
    {
      id: "age",
      groupId: "INFO",
    },
  ],
  rows: [
    {
      values: {
        age: 28,
        fname: "Morgan",
        lname: "Cooper",
        day: "3",
        year: "1998",
        month: "July",
      },
    },
  ],
  columGroups: [
    {
      id: "ORGANISATION",
      values: {
        DATETIME: "KAI",
        INFO: "KAI",
      },
    },
    {
      id: "TYPE",
      values: {
        DATETIME: "Date of Birth",
        INFO: "Personal Information",
      },
    },
  ],
};
