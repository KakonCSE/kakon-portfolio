/** Academic record, from the verified CV. */

export type Degree = {
  degree: string;
  institution: string;
  year: string;
  result: string;
};

export const education: Degree[] = [
  {
    degree: "B.Sc. in Computer Science and Engineering",
    institution: "Daffodil International University",
    year: "2022",
    result: "CGPA 3.73 / 4.00",
  },
  {
    degree: "Diploma in Engineering in Computer Technology",
    institution: "Gopalganj Polytechnic Institute",
    year: "2018",
    result: "CGPA 3.51 / 4.00",
  },
];
