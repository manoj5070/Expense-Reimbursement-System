export function generateUniqueId() {
    const now = new Date();

    const datePart =
        now.getFullYear().toString() +
        String(now.getMonth() + 1).padStart(2, '0') +
        String(now.getDate()).padStart(2, '0') +
        String(now.getHours()).padStart(2, '0') +
        String(now.getMinutes()).padStart(2, '0') +
        String(now.getSeconds()).padStart(2, '0') +
        String(now.getMilliseconds()).padStart(3, '0');
    const randomPart = Math.floor(100 + Math.random() * 900);

    return `${datePart}${randomPart}`;
}
if (localStorage.length === 0) {
    localStorage.clear();
}
