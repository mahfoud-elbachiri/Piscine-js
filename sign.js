function sign(x) {
    if (x > 0) return 1;
    if (x < 0) return -1;
    // -0, 0 or NaN.
    return 0;
  }

console.log(sign(10))