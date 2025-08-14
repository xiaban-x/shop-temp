class NumberFormatter {
    static format(number: number): string {
      return number.toLocaleString("en-US", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    }
  }
  
  export default NumberFormatter;
  