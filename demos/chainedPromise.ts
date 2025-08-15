const fetchUserData = () => {
	return fetch('https://jsonplaceholder.typicode.com/posts/1')
		.then((response) => {
			if (!response.ok) {
				throw new Error('Network response was not ok');
			}
			return response.json();
		})
		
		.then((userData) => {
			console.log('User Data:', userData);
		})
			
		.catch((error) => {
			console.error('Error: ', error);
		});
	};
	fetchUserData();