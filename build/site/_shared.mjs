import { F } from '../facts.mjs';
// Small phrase helpers so pages never retype a fact.
export const andList = (xs) => (xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')}, and ${xs.at(-1)}`);
export const phoneLink = `[${F.phone.display}](tel:${F.phone.tel})`;
export const emailLink = `[${F.email}](mailto:${F.email})`;
export const addressLine = `${F.address.street}, ${F.address.city}, ${F.address.region} ${F.address.zip}`;
export const hoursLine = `${F.hours.text}. ${F.hours.closed}.`;
