document.querySelectorAll('.increase-bid').forEach(button => {
  button.addEventListener('click', function (e) {
    e.stopPropagation();

    const priceSpan = this.closest('.product-info')
                          .querySelector('.bid-amount');

    let currentBid = parseInt(priceSpan.innerText);
    let increment = parseInt(this.innerText.replace(/\D/g, ''));

    priceSpan.innerText = currentBid + increment;
  });
});
