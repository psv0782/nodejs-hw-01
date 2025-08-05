import fs from 'node:fs/promises';
import { PATH_DB } from '../constants/contacts.js';

export const writeContacts = async (updatedContacts) => {
  try {
    const json = JSON.stringify(updatedContacts, null, 2);
    const writeFile = await fs.writeFile(PATH_DB, json, 'utf8');
    console.log('Дані успішно записані у файл.');
    return writeFile;
  } catch (err) {
    console.error('Помилка запису у файл:', err.message);
  }
};
