import {useGlobals} from 'storybook/manager-api';
import {PopoverProvider} from 'storybook/internal/components';
import React, {memo} from 'react';

import ColorPicker from './ColorPicker.js';
import DefaultSkinToolbarTab from './DefaultSkinToolbarTab.js';
import ToolbarTab from './ToolbarTab.js';

const getColorPickerTab = (defaultSkins, toolbarParamKey) => {
	if (defaultSkins) return null;
	return React.createElement(
		PopoverProvider,
		{
			ariaLabel: toolbarParamKey,
			placement: 'top',
			popover: React.createElement(ColorPicker, {colorPickerType: toolbarParamKey}),
			// the native color input draws outside the popover box
			scrollable: false
		},
		React.createElement(ToolbarTab, {toolbarParamKey: toolbarParamKey})
	);
};

const getToolbarComponent = (globals, isColorPicker, toolbarParamKey) => {
	if (isColorPicker) {
		return getColorPickerTab(globals['default skin styles'], toolbarParamKey);
	}

	if (globals['show all skins'] === "true") return null;

	return React.createElement(DefaultSkinToolbarTab, {toolbarParamKey: toolbarParamKey});
};

const Toolbar = memo(({isColorPicker, param}) => {
	const [globals] = useGlobals();

	return getToolbarComponent(globals, isColorPicker, param);
});

export default Toolbar;
