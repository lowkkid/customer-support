import {
    HiOutlineLightBulb,
    HiOutlineCurrencyDollar,
    HiOutlineChatBubbleLeftRight, HiOutlineBugAnt,
} from "react-icons/hi2";
import Stat from "./Stat.jsx";

function StatsByCategory({ byCategory }) {
  return (
    <>
      <Stat
        title="Feature Request"
        color="blue"
        icon={<HiOutlineLightBulb />}
        value={byCategory["FEATURE_REQUEST"]}
        to="/tickets?category=FEATURE_REQUEST"
      />
      <Stat
        title="Billing"
        color="green"
        icon={<HiOutlineCurrencyDollar />}
        value={byCategory["BILLING"]}
        to="/tickets?category=BILLING"
      />
      <Stat
        title="Bug"
        color="indigo"
        icon={<HiOutlineBugAnt/>}
        value={byCategory["BUG"]}
        to="/tickets?category=BUG"
      />
      <Stat
        title="General"
        color="yellow"
        icon={<HiOutlineChatBubbleLeftRight />}
        value={byCategory["GENERAL"]}
        to="/tickets?category=GENERAL"
      />
    </>
  );
}

export default StatsByCategory;
