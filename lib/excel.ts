import fs from "fs-extra";
import path from "path";
import * as xlsx from "xlsx";

const dataDir = path.join(process.cwd(), "data");

function getDataFilePaths(fileName: string) {
  const baseName = fileName.replace(/\.xlsx$/i, "");
  return {
    xlsxPath: path.join(dataDir, fileName),
    jsonPath: path.join(dataDir, `${baseName}.json`),
  };
}

export async function ensureDataDir() {
  await fs.ensureDir(dataDir);
}

export async function ensureWorkbook(fileName: string, headers: string[]) {
  await ensureDataDir();
  const { xlsxPath, jsonPath } = getDataFilePaths(fileName);
  if (await fs.pathExists(xlsxPath)) {
    return xlsxPath;
  }

  const workbook = xlsx.utils.book_new();
  const sheet = xlsx.utils.aoa_to_sheet([headers]);
  xlsx.utils.book_append_sheet(workbook, sheet, "Sheet1");

  try {
    xlsx.writeFile(workbook, xlsxPath);
  } catch {
    await fs.writeJson(jsonPath, [], { spaces: 2 });
  }

  return xlsxPath;
}

export async function readWorkbookRows(fileName: string, headers: string[]) {
  await ensureWorkbook(fileName, headers);
  const { xlsxPath, jsonPath } = getDataFilePaths(fileName);

  if (await fs.pathExists(jsonPath) && !(await fs.pathExists(xlsxPath))) {
    return (await fs.readJson(jsonPath)) as Record<string, unknown>[];
  }

  const workbook = xlsx.readFile(xlsxPath);
  const sheet = workbook.Sheets["Sheet1"];
  if (!sheet) {
    return [] as Record<string, unknown>[];
  }

  const rows = xlsx.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: "" });
  return rows.map((row) => {
    const normalized: Record<string, unknown> = {};
    for (const header of headers) {
      const value = row[header];
      if (typeof value === "string" && /^-?\d+(\.\d+)?$/.test(value.trim())) {
        normalized[header] = Number(value);
      } else {
        normalized[header] = value;
      }
    }
    return normalized;
  });
}

export async function writeWorkbookRows(fileName: string, rows: Record<string, unknown>[], headers: string[]) {
  await ensureDataDir();
  const { xlsxPath, jsonPath } = getDataFilePaths(fileName);
  const workbook = xlsx.utils.book_new();
  const data = [headers, ...rows.map((row) => headers.map((header) => row[header] ?? ""))];
  const sheet = xlsx.utils.aoa_to_sheet(data);
  xlsx.utils.book_append_sheet(workbook, sheet, "Sheet1");

  try {
    xlsx.writeFile(workbook, xlsxPath);
  } catch {
    await fs.writeJson(jsonPath, rows, { spaces: 2 });
    return;
  }

  await fs.writeJson(jsonPath, rows, { spaces: 2 });
}
