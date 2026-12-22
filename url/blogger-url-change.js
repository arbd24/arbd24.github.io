// url/blogger.js
(function() {
  // এখানে শুধু এই লাইনটা বদলাবে
  var CURRENT_DOMAIN = "https://ar7.shop";
  
  var script = document.createElement('script');
  script.src = CURRENT_DOMAIN + '/b-url/blogger.js';
  script.async = true;
  document.head.appendChild(script);
})();
