import {Button, ToggleButton} from 'storybook/internal/components';
import PropTypes from 'prop-types';
import React from 'react';

// Forwards `ref` and the remaining props so it can be used as a `PopoverProvider` trigger.
// The Storybook manager runs React 18, so `forwardRef` is still required.
const ToolbarTab = React.forwardRef(({isActive, toggleState, toolbarParamKey, ...rest}, ref) => {
	const props = {
		...rest,
		ariaLabel: false,
		padding: 'small',
		ref,
		style: {display: 'flex', flexDirection: 'column'},
		variant: 'ghost'
	};

	if (toggleState) {
		return React.createElement(
			ToggleButton,
			{...props, onClick: toggleState, pressed: isActive},
			toolbarParamKey
		);
	}

	return React.createElement(Button, props, toolbarParamKey);
});

ToolbarTab.displayName = 'ToolbarTab';

ToolbarTab.propTypes = {
	isActive: PropTypes.bool,
	toggleState: PropTypes.func,
	toolbarParamKey: PropTypes.string
};

export default ToolbarTab;
