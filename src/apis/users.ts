export const getUsers = async (): Promise<UsersResponse> => {
  const ulr = 'https://dummyjson.com/users';
  const response = await fetch(ulr, { method: 'GET' });
  const data: UsersResponse = await response.json();
  console.log(data);
  return data;
};
