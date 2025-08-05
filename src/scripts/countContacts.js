import { readContacts } from '../utils/readContacts.js';

export const countContacts = async () => {
  try {
    const readFile = await readContacts();
    let count = 0;
    for (let i = 1; i <= readFile.length; i++) {
      count += 1;
    }
    return count;
  } catch (error) {
    console.error(error.message);
  }
};

console.log(await countContacts());
