# Consuming Web APIs with TypeScript 5

## Advanced Topics

### Customizing Headers and Request Options
- Headers are often referred to as meta information of HTTP requests and responses
- Key Reasons to Customize Headers
	- Authentication
	- Content-Type: Tells how to interpret payload
	- Accept: Communicates preferred response format
	- Cache-Control: To optimize performance
- ![Headers](images/headers.png)

### Query Parameters and URL Manipulation
- Query Parameters: Refining Data Requests
- ![Query Parameters](images/queryParameters.png)
	- ? Start of Query String (Key value pairs)
	- & Separator 
- POST Data Fields
	- Allow to send sensitive information without exposing in the URL
	- Key value repairs sent in the POST request
	- ![POST Data Fields](images/postDataFields.png)
- Fetch request using the POST method and stringify the userData

### Data Parsing and JSON Responses
- JavaScript Object Notation (JSON)
- JSON Object vs. JSON String
	![JSON Object vs. JSON String](images/objectVsString.png)
- Stringify: Converts a JavaScript object into a JSON string (that makes it easily shared/saved)
	- ![Stringify](images/stringify.png)
- JSON Selectors/Query
	- Selects the current element
	- [] Selects an element from an array
	- {} Selects an element from an object

### Progress Tracking and Streaming Responses
- Server-Client: Request to server and Response to client all at one time 
- Streaming: Data is incrementally given piece by piece 
- Progress Tracking: Displaying how much of the file is received with time
	- ![Progress Tracking](images/progressTracking.png)
		- receivedSize: Keep track of amount of data received
		- Header determines size of content 
		- totalSize: Size in bytes
		- downloadInterval: Periodically show progress
		- reader: Read the data stream in chunks

### Error Handling Strategies and Status Codes
- Error Handling Strategies
	- Try-Catch
	- Status Codes
		- 1xx Informational Status Codes
			- 100 (Continue): Informs the client to continue sending the request body
			- 101 (Switching Protocols): Indicates a change in protocol
		- 2xx Success Status Codes
			- 200 (OK): Request was successful, and the server responds with the requested data
			- 201 (Created): Typically used after a successful POST request to indicate that a new resource has been created
			- 204 (No Content): Signals successful execution with no response body, often seen in DELETE requests
		- 3xx Informational Status Codes
			- 301 (Moved Permanently): Informs the client that the resource has moved permanently to a new location
			- 304 (Not Modified): Indicates that the client’s cached version is still valid; no need to refetch
		- 4xx Success Status Codes
			- 400 (Bad Request): Used for malformed requests
			- 403 (Forbidden): Denies access to a resource, often due to insufficient permissions
			- 404 (Not Found): The requested resource could not be found on the server
		- 5xx Success Status Codes
			- 500 (Internal Server Error), 502 (Bad Gateway), and 504 (Gateway Timeout)
	- Retry Mechanisms
	- Fallback Mechanisms

### Mapping Resources Objects
- Enhances code readability with concise property names in responses
- Averts format errors by ensuring data integrity
- Boosts performance by reducing JSON parsing redundacy
- Example
	- ![Mapping Resources Objects](images/mapResourceObjects.png)

### Securing API
- Getting access to resources after being authenticated (proof of identity), which is the first line of defence when securing API interactions
- Types of Authentication
	- Token-Based Authentication, OAuth (third party), API Keys, and Basic Authentication
- Authorization Techniques
	- Role-Based Access Control (RBAC), Attribute-Based Access Control (ABAC), OAuth Scopes, Custom Logic

### Implementing Token-Based Authentication
- Uses a token to verify the identity of a user or application. A token is a unique identifier that is generated in a secure manner by the server and sent to the user application
- ![Token-Based Authentication](images/tokenAuthentication.png)!
	- Accepts token as a parameter
	- Retrieves information about authenticated user
	- Set content-type header to expect json response

### Cross-origin Resource Sharing (CORS) Considerations
- A mechanism that allows web applications to hake HTTPS requests across boundaries
- ![CORS](images/cors.png)
- Ways to Secure Sensitive Data
	- Same-Origin Policy Enforcement
	- Security
	- Flexibility and Power
	- Data Protection
	- Controlled Access

### Client-Side Caching
- Stores API responses locally, reducing the need to repeatedly fetch the same data over and over from the server
- Example: User-Login
	- ![Credentials](images/credentials.png)
		- saveLoginCredentials: Stores users credentials
		- handleCredentialInput: Checks local storage for previously saved credentials
	- ![checkStoredCredentials](images/checkStoredCredentials.png)
		- Checks if cached credentials are available
	- ![handleLogin](images/handleLogin.png)
		- Demonstrates client-side caching in the client process
		- Adding it to local storage
		- Not needing to log in using user information each time since it stores the username/password information

### Handling Complex API Responses
- Nested Data Structures
	- Tree: Hierarchical structure with nodes/edges connected in a parent-child relationship (like in XML)
	- Graph: Data Structure where nodes are connected by edges. Graphs lack strict hierarchy, fostering complex relationships
- Handling Data Structures:
	- Recursive Algorithm and Libraries
- Though, it is important to normalize and transform API resources for readability and improved performance

### Strategies for Dealing with Large Dataset
- Pagination
	- Breaking down a large dataset into smaller more manageable chunks of data/pages
		- ![Pagination](images/Pagination.png)
- Lazy Loading
- Data Filtering
- Data Caching
- Compression
- Optimized Requests
- Server-Side Processing
- Progressing Loading

### Caching and Performance Optimization
- Browser Caching Mechanisms and Cache-Control Headers
- Browser Caching: Stores copies of web resources locally on a user’s device
	- Enables browsers to load subsequent visits to a web page more swiftly by retrieving cached resources instead of making new network requests every time to the server
	- Overall improves performance, reduces bandwidth usage, reduces load on servers, and improves 
- Cache Control Headers: HTTP headers used to specify the maximum amount of time that a resource should be cached
- Client-Side Caching: Involves storing API responses on the user’s device, suc as in their browser, to reduce the need for repeated network requests and enhance the TypeScript that demonstrates client-side caching
	- ![clientSideCaching](images/clientSideCaching.png)
		- Stores user’s credentials such as username and password
		- Checks local storage for previously saved credentials
		- If so, triggers a login attempt 
		- If login attempt succeeds, ensure that users don’t need to log on each time they visit the site, which is client-side caching

### Service Workers
- For offline capability, improved performance, reduced server load, background synchronization
- Implementing Service Workers
	- Registration, Installation, Activation, Fetching/Caching

### Performance Optimization Strategies
- Reduce # of requests
- Implement Caching
- Optimize Data Transfer
- Implement Rate Limiting
- Parallelize Requests
- Monitor and Analyze Performance

### Error Handling and Retry Strategies
- Retry Strategies are mechanisms that allow the application to automatically attempt failed API requests again after a predefined delay or under certain conditions
	- ![Retry Strategies](images/retry.png)

### Efficient Data Fetching Techniques
- Caching and Data Management
- Pagination
- Batching: Grouping multiple API requests together and sending them in a single batch
- Prefetching: Fetching data before it’s actually needed
- Additional Considerations: API Versioning

### Handling Concurrent Requests and Rate Limiting
- Handling concurrent requests: refers to the ability to handle multiple requests to teh API at the same time
- Rate Limiting: Refers to the practice of limiting the number of requests that can be made to the API within a given period of time

### Implementing Long-Polling and Real-Time APIs
- Real-Time Updates, Enhanced Interactivity, Reduced Latency, and Resource Efficiency
- ![Long-Polling](images/longPolling.png)
	- Client would send a GET request to the long-polling endpoint. The server would wait for new data to become available. Once new data is available, the server would send it to the client. The client would then need to parse the data and update the UI accordingly

### Web Sockets
	- Full-Duplex Communication, Contrast with Traditional HTTP, Ideal for applications that require instant updates or interactive features

### Server-Sent Events (SSE)
- Unidirectional Communication, Efficient Streaming, Useful when the server needs to push real-time updates to clients
- ![SSE](images/sse.png)
	- Create a WebSocket connection to the WebSocket server. Event listener is a triggered when the client receives a message from the server. Final event listener is triggered when the WebSocket connection is closed. Code checks if the connection was closed