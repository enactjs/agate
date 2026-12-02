import '@testing-library/jest-dom';
import {act, render, renderHook, screen} from '@testing-library/react';
import {createRef} from 'react';

import {ScrollButton} from '../ScrollButton';
import useScrollButtons from '../ScrollButtons';

const props = {
	focusableScrollButtons: 'false',
	nop: () => {},
	preventBubblingOnKeyDown: 'false',
	rtl: 'false',
	vertical: 'false'
};

describe('ScrollButton specs', () => {
	// ref property can't be accessed with react testing library. This test is only for increasing code coverage - [feature/WRP-3081]
	test('should accept a function as `ref` prop', () => {
		render(<ScrollButton icon="circle" ref={() => {}} />);

		const button = screen.getByRole('button');

		expect(button).toBeInTheDocument();
	});

	test('should set an object `ref` to the button node', () => {
		const ref = createRef();
		render(<ScrollButton icon="circle" ref={ref} />);

		const expected = screen.getByRole('button');
		const actual = ref.current;

		expect(actual).toBe(expected);
	});

	test('should call a function `ref` with the button node', () => {
		const ref = jest.fn();
		render(<ScrollButton icon="circle" ref={ref} />);

		const expected = screen.getByRole('button');

		expect(ref).toHaveBeenLastCalledWith(expected);
	});

	test('should clear the `ref` on unmount', () => {
		const ref = createRef();
		const {unmount} = render(<ScrollButton icon="circle" ref={ref} />);

		unmount();

		expect(ref.current).toBeNull();
	});
});

describe('ScrollButtons specs', () => {
	test('should return `true` for `isOneOfScrollButtonsFocused`', () => {
		const functions = renderHook(() => useScrollButtons(props)).result.current;
		let aux;
		act(() => {
			aux = functions.isOneOfScrollButtonsFocused();

			// functions called in order to increase code coverage
			functions.focusOnButton();
			functions.onClickNext();
			functions.onClickPrev();
			functions.updateButtons({scrollLeft: 1, maxLeft: 0});
		});

		expect(aux).toBe(true);
	});
});
