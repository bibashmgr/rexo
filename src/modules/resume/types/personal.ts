export type Location = {
  streetAddress: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
};

export type Personal = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: Location;
  socials: string[];
  summary: string;
};
