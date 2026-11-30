import { useState } from "react";
import QuickAdd from "../Transactions/QuickAdd";
import Insights from "../Transactions/Insights";
import TransactionChart from "../Transactions/TransactionChart";
import TransactionList from "../Transactions/TransactionList";

const Dashboard = () => {
  const [chartKey, setChartKey] = useState(0);
  const [listKey, setListKey] = useState(0);

  return (
    <>
      <QuickAdd
        onAdded={() => {
          setChartKey((v) => v + 1);
          setListKey((v) => v + 1);
        }}
      />
      <Insights key={chartKey} />
      <TransactionChart key={`chart-${chartKey}`} />
      <TransactionList reload={listKey} onChange={() => setChartKey((v) => v + 1)} />
    </>
  );
};

export default Dashboard;