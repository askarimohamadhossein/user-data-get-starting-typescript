import { useEffect, useState } from 'react';
import { getUsers } from '../apis/users';

export default function UsersComponent() {
  const [users, setUsers] = useState<Users[]>([]);

  useEffect(() => {
    getUsers()
      .then((data) => setUsers(data.users))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1 className="font-bold text-5xl text-center m-10 ">USERS LIST</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mx-auto container gap-2 border-2 border-gray-200 rounded-2xl p-5">
        {users.map((user) => (
          <div
            className="flex justify-between flex-wrap shadow-md p-4 rounded-2xl cursor-pointer
             transition-all duration-100 ease-in-out
             hover:scale-105 hover:shadow-xl hover:bg-blue-100 "
          >
            <div className=" " key={user.id}>
              <p className="font-semibold text-gray-700 text-xs ">
                نام: {user.firstName}
              </p>
              <p className="font-semibold text-gray-700 text-xs ">
                نام خانوادگی: {user.lastName}
              </p>
              <p className="font-semibold text-gray-700  text-xs">
                سن: {user.age}
              </p>
              <p className="font-semibold text-gray-700  text-xs">
                تاریخ تولد: {user.birthDate}
              </p>
              <p className="font-semibold text-gray-700 text-xs ">
                گروه خونی: {user.bloodGroup}
              </p>
              <p className="font-semibold text-gray-700 text-xs ">
                رنگ چشم: {user.eyeColor}
              </p>

              <p className="font-semibold text-gray-700 text-xs ">
                جنسیت: {user.gender}
              </p>
              <p className="font-semibold text-gray-700  text-xs">
                رنگ مو: {user.hair.color}
              </p>
              <p className="font-semibold text-gray-700 text-xs ">
                قد: {user.height}
              </p>

              <p className="font-semibold text-gray-700  text-xs">
                کشور: {user.address.country}
              </p>

              <p className="font-semibold text-gray-700  text-xs">
                تاریخ انقضاء کارت: {user.bank.cardExpire}
              </p>

              <p className="font-semibold text-gray-700 text-xs ">
                دپارتمان شرکت: {user.company.department}
              </p>
              <p className="font-semibold text-gray-700 text-xs ">
                ایمیل: {user.email}
              </p>
            </div>
            <div>
              <img
                src={user.image}
                alt={`${user.firstName} ${user.lastName}`}
                width={100}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
