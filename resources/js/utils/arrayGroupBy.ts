const arrayGroupBy = <T>(array: T[], key: keyof T): Record<string, T[]> => {
    return array.reduce(
        (groups, item) => {
            const groupKey = String(item[key]);
            if (!groups[groupKey]) {
                groups[groupKey] = [];
            }
            groups[groupKey].push(item);
            return groups;
        },
        {} as Record<string, T[]>,
    );
};

export default arrayGroupBy;
