const userId = 1;

const apiUrl = "https://jsonplaceholder.typicode.com/posts"; // API Endpoint (the API for retrieving points)

const queryURL = `${apiUrl}?userId=${userId}`; // Literals

fetch (queryURL) // Fetch function to use the GET function for the URL
	.then(response => response.json())
	.then(data => {
		console.log('Query Parameter Example - Response Data:', data); // Log response data back to the console
	})
	.catch(error => {
		console.error('API Error: ', error) // Get posts from users with an ID of 1
	})