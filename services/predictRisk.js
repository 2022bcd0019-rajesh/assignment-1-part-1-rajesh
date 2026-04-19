function predictRisk(data) {
  console.log("Processing data:", data);

  if (data.tickets_last_30_days > 5) {
    return "HIGH";
  }

  if (data.monthly_charge_increase && data.tickets_last_30_days >= 3) {
    return "MEDIUM";
  }

  if (
    data.contract_type === "month-to-month" &&
    data.complaint === true
  ) {
    return "HIGH";
  }

  return "LOW";
}

module.exports = predictRisk;