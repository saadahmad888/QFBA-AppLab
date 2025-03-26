(function() {
    var copyButton = document.querySelector('.copy a');
    var copyInput = document.querySelector('.copy input');
    copyButton.addEventListener('click', function(e) {
      e.preventDefault();
      var text = copyInput.select();
      document.execCommand('copy');
    });
  
    copyInput.addEventListener('click', function() {
      this.select();
    });
  })();