export const useNavigation = () => {
	const navigation = (path) => {
		window.location.hash= `#${path}`;
	};

	return navigation;

};