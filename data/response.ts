type GroupId = "DATETIME" | "INFO";

export const response: {
  columns: { id: string; groupId: GroupId }[];
  rows:  Record<string, string>[];
  columnGroups: { id: string; values: Record<GroupId, string> }[];
} = {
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
      id: "24323",
      age: "28",
      fname: "Morgan",
      lname: "Cooper",
      day: "3",
      year: "1998",
      month: "July",
    },
  ],
  columnGroups: [
    {
      id: "ORGANISATION",
      values: {
        DATETIME: "KAI Consulting",
        INFO: "KAI Consulting",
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

const target = [
  {
    groupId: "KAI Consulting",
    children: [
      {
        groupId: "Personal Information",
        children: [{ field: "fname" }, { field: "lname" }, { field: "age" }],
      },
      {
        groupId: "Date of Birth",
        children: [{ field: "month" }, { field: "year" }, { field: "day" }],
      },
    ],
  },
];
