import React from "react";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  Label,
  YAxis,
  LabelList,
  AreaChart,
  Tooltip,
  Area,
} from "recharts";
import Loader from "../../Loader/Loader";
import { useGetUsersAnalyticsQuery } from "@/redux/features/analytics/analyticsApi";
import { styles } from "@/app/styles/style";

type Props = {
  isDashboard?: boolean;
};

const UserAnalytics = ({ isDashboard }: Props) => {
  const analyticsData = [
    { name: "Janu 2023", count: 440 },
    { name: "Febr 2023", count: 8240 },
    { name: "March 2023", count: 340 },
    { name: "April 2023", count: 4540 },
    { name: "May 2023", count: 2040 },
    { name: "June 2023", count: 3440 },
    { name: "July 2023", count: 340 },
    { name: "August 2023", count: 5440 },
    { name: "Sept 2023", count: 1440 },
    { name: "Octo 2023", count: 6440 },
    { name: "Novem 2023", count: 4440 },
    { name: "Decem 2023", count: 440 },
  ];

  const { data, isLoading } = useGetUsersAnalyticsQuery({});

  // const analyticsData: any = [];

  // data &&
  //   data.users.Last12Months.forEach((item: any) => {
  //     analyticsData.push({ name: item.month, count: item.count });
  //   });

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div
          className={`${
            !isDashboard
              ? "mt-[50px]"
              : "mt-[50px] dark:bg[#111C43] shadow-sm pb-5 rounded-sm"
          }`}
        >
          <div className={`${!isDashboard ? "ml-8 mb-5" : ""}`}>
            <h1
              className={`${styles.title} ${
                !isDashboard && "!text-[20px]"
              } px-5 !text-start`}
            >
              Users Analytics
            </h1>
            {!isDashboard && (
              <p className={`${styles.label} px-5`}>
                Last 12 months analytics data.
              </p>
            )}
          </div>
          <div
            className={`w-full ${
              isDashboard ? "h-[30vh]" : "h-screen"
            } flex items-center justify-center`}
          >
            <ResponsiveContainer
              width={isDashboard ? "100%" : "90%"}
              height={isDashboard ? "50%" : "100%"}
            >
              <AreaChart
                data={analyticsData}
                margin={{
                  top: 20,
                  right: 30,
                  left: 0,
                  bottom: 0,
                }}
              >
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="count"
                  stroke="#4d62d9"
                  fill="#4d62d9"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </>
  );
};

export default UserAnalytics;
