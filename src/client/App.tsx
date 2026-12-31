import {type JSX} from 'react';
import {BrowserRouter, Routes, Route} from 'react-router';
import {About} from './About.js';
import {Home} from './Home.js';

export const App = (): JSX.Element => (
	<BrowserRouter>
		<Routes>
			<Route path="/" element={<Home />} />
			<Route path="/about" element={<About />} />
		</Routes>
	</BrowserRouter>
);
