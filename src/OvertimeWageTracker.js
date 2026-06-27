class OvertimeWageTracker {
  constructor(expectedRate) {
    this.expectedRate = expectedRate;
    this.records = [];
  }

  addRecord(workerName, actualRate, hours) {
    const variance = actualRate - this.expectedRate;
    const status = variance >= 0 ? "OK" : "UNDERPAID";
    this.records.push({ workerName, actualRate, hours, variance, status });
  }

  getReport() {
    return this.records;
  }
}

module.exports = OvertimeWageTracker;