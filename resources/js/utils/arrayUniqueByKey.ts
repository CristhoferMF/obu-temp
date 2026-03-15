// eslint-disable-next-line
const arrayUniqueByKey = (array: any[], key: string) => [...new Map(array.map((item) => [item[key], item])).values()];

export default arrayUniqueByKey;
