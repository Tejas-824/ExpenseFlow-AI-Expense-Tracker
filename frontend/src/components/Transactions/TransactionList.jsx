import { useState } from "react";
import TransactionChart from "../Transactions/TransactionChart";
import TransactionList from "../Transactions/TransactionList";

const Dashboard = () => {
  const [version, setVersion] = useState(0);

  return (
    <>
      <TransactionChart key={version} />
      <TransactionList onChange={() => setVersion((v) => v + 1)} />
    </>
  );
};

export default Dashboard;