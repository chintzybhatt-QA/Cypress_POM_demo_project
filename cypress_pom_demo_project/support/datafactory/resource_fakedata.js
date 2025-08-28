import { faker } from '@faker-js/faker';

export function generate_resource_data() {
  const stormType = faker.helpers.arrayElement(["Cyclone", "Hurricane", "Typhoon"]);
  const stormName = faker.person.firstName();

  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    phone: faker.string.numeric(10),
    email: faker.internet.email(),
    gender: faker.helpers.arrayElement(['Male', 'Female', 'Other']),
    streetAddress: faker.string.numeric(4),
    jobTitles: faker.helpers.arrayElement(['Driver', 'Assessor']),
    teamLeadStatus: faker.helpers.arrayElement(['yes']),
    city: faker.helpers.arrayElement([
      'New York', 'Los Angeles', 'Houston', 'Philadelphia', 'San Diego', 'Dallas'
    ]),
    topic: `${stormType} ${stormName}`,

    time: {
      hh: faker.helpers.arrayElement([
        '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'
      ]),
      mm: faker.helpers.arrayElement([
        '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'
      ]),
      period: faker.helpers.arrayElement(['AM', 'PM']),
    },

    search: {
      search_Firstname: faker.helpers.arrayElement(['Leonora', 'Onie', 'Ebba', 'Jevon']),
      search_lastname: faker.helpers.arrayElement(['Bergstrom', 'Bartell', 'Weissnat']),
      search_first_last_name: faker.helpers.arrayElement(['Josiah Graham', 'Amina Dooley', 'Corine Beahan']),
      search_email: faker.helpers.arrayElement([
        'chintanbhatt+s198@example.com',
        'chintanbhatt+p155@example.com',
        'chintanbhatt+g140@example.com',
        'chintanbhatt+r93@example.com'
      ]),
      search_phone: faker.helpers.arrayElement(['(335) 503-1798', '(780) 256-7329']),
      search_phone_Noformat: faker.helpers.arrayElement(['3355031798', '7802567329']),
      search_multiple_data_name: faker.helpers.arrayElement(['Amina Dooley,Corine Beahan']),
      search_multiple_data_email: faker.helpers.arrayElement([
        'chintanbhatt+s198@example.com,chintanbhatt+p155@example.com'
      ]),
      search_multiple_data_phone: faker.helpers.arrayElement([
        '(335) 503-1798,(780) 256-7329,7802567329'
      ]),
    }
  };
}