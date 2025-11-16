const newWin = window.open("", "_blank");

newWin.document.write(`
  <iframe 
      src="https://gointospace.app" 
      style="width:100vw; height:100vh; border:none;">
  </iframe>
`);
newWin.document.close();
