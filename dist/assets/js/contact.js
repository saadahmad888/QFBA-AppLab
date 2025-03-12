setTimeout(function() {
  
    $('.recaptcha').each(function() {
      grecaptcha.render(this.id, {
        'sitekey': '6LdVkwkUAAAAACeeETRX--v9Js0vWyjQOTIZxxeB',
        "theme":"light"
      });
    });
    
  }, 2000);