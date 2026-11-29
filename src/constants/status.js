import { alpha } from "@mui/material/styles";

// Las claves son los valores que espera el backend: no se cambian.
export const STATUS = {
    "in process": { label: "En proceso", color: "#C1C1C7" },
    complete: { label: "Completada", color: "#E2C991" },
    incomplete: { label: "Incompleta", color: "#E58B91" },
};

// Más apagado que Silver para que un estado desconocido no se confunda con "En proceso".
const FALLBACK_COLOR = "#929296";

export function getStatus(value) {
    return STATUS[value] ?? { label: value, color: FALLBACK_COLOR };
}

export const STATUS_OPTIONS = Object.entries(STATUS).map(([value, config]) => ({ value, ...config }));

export function statusPillSx(color) {
    return {
        color,
        bgcolor: alpha(color, 0.12),
        border: `1px solid ${alpha(color, 0.4)}`,
        borderRadius: 999,
        fontWeight: 600,
    };
}
