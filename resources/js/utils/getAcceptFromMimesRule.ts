// required|file|mimes:pdf|max:2048
// required|file|mimes:pdf
export const getAcceptFromMimesRule = (rule: string) => {
    // extract only mimes:pdf
    const regex = /mimes:([^|]+)/;
    const match = rule.match(regex);
    if (!match) {
        return;
    }
    const mimes = match[1].split(',');
    const accept = mimes.map(mime => `.${mime}`);
    return accept.join(',');
}
