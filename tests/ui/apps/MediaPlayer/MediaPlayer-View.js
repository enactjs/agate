import Heading from '../../../../Heading';
import MediaPlayer from '../../../../MediaPlayer';
import ThemeDecorator from '../../../../ThemeDecorator';
import spotlight from '@enact/spotlight';

import tone1 from '../../../audio/tone1.wav';
import tone2 from '../../../audio/tone2.wav';
import tone3 from '../../../audio/tone3.wav';

// NOTE: Forcing pointer mode off, so we can be sure that regardless of webOS pointer mode the app
// runs the same way
spotlight.setPointerMode(false);

const audioFiles = [tone1, tone2, tone3];

const app = (props) => <div {...props}>
	<div style={{display: 'inline-block', marginTop: '40px', width: '50%'}}>
		<Heading size="tiny">Media Player Default</Heading>
		<MediaPlayer id="mediaPlayerDefault">
			{
				audioFiles.map((audioFile, index) => (<source key={index} src={audioFile} type="audio/wav" />))
			}
		</MediaPlayer>
	</div>
	<div style={{display: 'inline-block', marginTop: '40px', width: '50%'}}>
		<Heading size="tiny">Media Player Disabled</Heading>
		<MediaPlayer id="mediaPlayerDisabled" disabled>
			{
				audioFiles.map((audioFile, index) => (<source key={index} src={audioFile} type="audio/wav" />))
			}
		</MediaPlayer>
	</div>
	<div style={{display: 'inline-block', marginTop: '80px', width: '50%'}}>
		<Heading size="tiny">Media Player SpotlightDisabled</Heading>
		<MediaPlayer id="mediaPlayerSpotlightDisabled" spotlightDisabled>
			{
				audioFiles.map((audioFile, index) => (<source key={index} src={audioFile} type="audio/wav" />))
			}
		</MediaPlayer>
	</div>
	<div style={{display: 'inline-block', marginTop: '80px', width: '50%'}}>
		<Heading size="tiny">Media Player Tiny</Heading>
		<MediaPlayer id="mediaPlayerTiny" type="tiny">
			{
				audioFiles.map((audioFile, index) => (<source key={index} src={audioFile} type="audio/wav" />))
			}
		</MediaPlayer>
	</div>
</div>;

export default ThemeDecorator(app);
