const button = document.getElementById('run');
const input = document.getElementById('input');

button.addEventListener('click', (e) => {
	const file = input.files[0];
	const reader = new FileReader();
	const masterString = "roygbv";
	var currentChar = "r";

	reader.onload = (event) => {
		//console.log(event.target.result);
		const content = event.target.result;
		var nextChar = 0;

		while(nextChar < content.length) {

			var distance = masterString.at(content.) - masterString.at()
			console.log("Distance: " + masterString.at(currentChar));

			nextChar++;
		}

		//console.log(content);
	};

	reader.readAsText(file);
})