export const generateId = () => {
    return Math.random().toString(16).slice(2, 6);
};

export const filterData = (data, queryParams) => {
    if (!queryParams || Object.keys(queryParams).length === 0) {
        return data; 
    }

    return data.filter(item => {
        for (let key in queryParams) {
            if (String(item[key]) !== String(queryParams[key])) {
                return false;
            }
        }
        return true;
    });
};

export const paginateData = (data, page = 1, limit = 10) => {
    if (!Array.isArray(data)) return [];
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    return data.slice(startIndex, endIndex);
};

export const calculateScore = (correct, total) => {
    if (total === 0) return 0;
    if (correct < 0 || total < 0) return 0;
    return Number(((correct / total) * 100).toFixed(2));
};
