// Centralized logic for creating the uploads folder and saving CSV files
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function saveCsvFile(csvContent, customFileName) {
  // Ensure the uploads folder exists
  const uploadsFolder = path.join(__dirname, '../uploads');
  await fs.mkdir(uploadsFolder, { recursive: true });

  // Determine the file name, defaulting to timestamp if none provided
  let fileName = customFileName || `data_${Date.now()}.csv`;
  if (!fileName.toLowerCase().endsWith('.csv')) fileName += '.csv';

  // Full path where the CSV will be saved
  const filePath = path.join(uploadsFolder, fileName);

  // Save the CSV content to disk
  await fs.writeFile(filePath, csvContent);

  console.log(`CSV saved at: ${filePath}`);
  return filePath;
}
