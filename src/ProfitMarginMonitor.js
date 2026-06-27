class ProfitMarginMonitor {
  constructor(targetMargin) {
    this.targetMargin = targetMargin;
    this.products = [];
  }

  addProduct(productName, costPrice, sellingPrice) {
    const margin = ((sellingPrice - costPrice) / sellingPrice) * 100;
    const status = margin >= this.targetMargin ? "GOOD" : "LOW MARGIN";
    this.products.push({ productName, costPrice, sellingPrice, margin, status });
  }

  getReport() {
    return this.products;
  }
}

module.exports = ProfitMarginMonitor;