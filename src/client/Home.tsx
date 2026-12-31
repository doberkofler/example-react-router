import {type JSX} from 'react';
import {Link} from 'react-router';

export const Home = (): JSX.Element => (
	<div>
		<h1>Home Page</h1>
		<p>Welcome to the home page!</p>
		<Link to="/about">Go to About Page</Link>
	</div>
);
