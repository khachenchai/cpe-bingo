const parseCSVLine = (line: string): string[] => {
    const result: string[] = [];

    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];

        if (char === '"') {
            inQuotes = !inQuotes;
            continue;
        }

        if (char === ',' && !inQuotes) {
            result.push(current.trim());
            current = '';
            continue;
        }

        current += char;
    }

    result.push(current.trim());

    return result;
};

const normalizeValue = (value: string) => {
    if (value === "yes" || value === "ใช่") return true;
    if (value === "no" || value === "ไม่") return false;

    return value;
};

export const csvToJson = (csvFile: File): Promise<any[]> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => {
            try {
                const text = reader.result as string;

                const lines = text
                    .split(/\r?\n/)
                    .filter(line => line.trim() !== '');

                const headers = parseCSVLine(lines[0]);

                const json = lines.slice(1).map(line => {
                    const values = parseCSVLine(line);

                    const obj: any = {};

                    headers.forEach((header, index) => {
                        obj[header] = normalizeValue(values[index] ?? '');
                    });

                    return obj;
                });

                resolve(json);
            } catch (err) {
                reject(err);
            }
        };

        reader.onerror = (err) => {
            reject(err);
        };

        reader.readAsText(csvFile);
    });
};