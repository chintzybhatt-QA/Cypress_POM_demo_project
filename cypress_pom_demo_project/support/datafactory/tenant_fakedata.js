import { faker } from '@faker-js/faker';

export function generateTenantData() {
  return {
    companyName: faker.company.name(),
    tenantName: faker.word.noun() + faker.number.int({ min: 100, max: 999 }),
    ein: faker.string.numeric(9), // 9-digit EIN
    companyType: faker.helpers.arrayElement(["UTILITY", "COOP", "CONTRACTOR"]),
    serviceArea: faker.helpers.arrayElement(["Alabama", "Alaska", "Arizona"]),
    address: faker.location.streetAddress({ useFullAddress: false }),
    name: faker.person.fullName(),
    email: faker.internet.email(),
    phone: faker.phone.number('##########') // 10 digits
  };
}
