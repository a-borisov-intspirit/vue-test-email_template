const mockedData = [
  {
    id: 1,
    name: "John Doe",
    email: "xHq0B@example.com",
    phone: "011-962-7516",
    site: "hildegard.org",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "o4Nl8@example.com",
    phone: "011-222-3333",
    site: "anastasia.net",
  },
  {
    id: 3,
    name: "Alice Johnson",
    email: "g5G0B@example.com",
    phone: "011-444-5555",
    site: "ramiro.info",
  },
  {
    id: 4,
    name: "Bob Brown",
    email: "lHx5Y@example.com",
    phone: "011-666-7777",
    site: "kale.biz",
  },
  {
    id: 5,
    name: "Eve Wilson",
    email: "Gz4o0@example.com",
    phone: "011-888-9999",
    site: "davon.net",
  },
  {
    id: 6,
    name: "Charlie Davis",
    email: "2c9l4@example.com",
    phone: "011-111-2222",
    site: "tad.info",
  },
  {
    id: 7,
    name: "Olivia Taylor",
    email: "Gz4o0@example.com",
    phone: "011-333-4444",
    site: "kaylee.net",
  },
  {
    id: 8,
    name: "Liam Martinez",
    email: "2c9l4@example.com",
    phone: "011-555-6666",
    site: "kayl2ee.net",
  },
  {
    id: 9,
    name: "Emma Anderson",
    email: "Gz4o0@example.com",
    phone: "011-777-8888",
    site: "kaylee3.net",
  },
  {
    id: 10,
    name: "Noah Thompson",
    email: "2c9l4@example.com",
    phone: "011-999-0000",
    site: "kaylee4.net",
  },
];

export const getRandomUser = () => {
  const data = Math.floor(Math.random() * mockedData.length);
  return mockedData[data];
};
