const button = document.getElementById('run');
const input = document.getElementById('input');

button.addEventListener('click', (e) => {
	const file = input.files[0];
	const reader = new FileReader();

	reader.onload = (event) => {
		//console.log(event.target.result);
		const content = event.target.result;
		const lines = content.split(/\r?\n/);
		const countMap = new Map();
		lines.forEach(line => {
			if(countMap.get(line) == null) {
				countMap.set(line, 1);
			} else {
				var currentCount = countMap.get(line);
				countMap.set(line, currentCount+1);
			}
		});

		const sortedDescCountMap = new Map([...countMap].sort((a, b) => a[1] - b[1]));

		var c = 0;
		var lowestThree = [];
		sortedDescCountMap.forEach((val, key) => {
			if(c < 3) {
				console.log(key + ': ' + val);
				lowestThree.push(key);
			}
			c++;
		});

		console.log(lowestThree);
		console.log("Lowest 3 multiplied together: " + (lowestThree[0] * lowestThree[1] * lowestThree[2]));
	};

	reader.readAsText(file);
})