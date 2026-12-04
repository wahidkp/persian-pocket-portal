type Fields = Record<string, unknown>;

function emit(level: "info" | "warn" | "error", fields: Fields | string, message?: string) {
  const payload = typeof fields === "string" ? { message: fields } : { ...fields, message };
  const line = JSON.stringify({ level, time: new Date().toISOString(), ...payload });
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.log(line);
}

export const logger = {
  info: (fields: Fields | string, message?: string) => emit("info", fields, message),
  warn: (fields: Fields | string, message?: string) => emit("warn", fields, message),
  error: (fields: Fields | string, message?: string) => emit("error", fields, message),
};
