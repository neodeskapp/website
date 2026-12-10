// The IoT devices of the shots console: two made-up devices of Kestrel Freight that sign in
// to the console's CDAP gateway as admin, register their widgets and keep sending
// heartbeats. instance.sh starts it inside the container with the admin password.
//
//   node cdap.cjs <file with the admin password>
const fs = require('node:fs');

const password = fs.readFileSync(process.argv[2], 'utf8').trim();
const url = process.env.CDAP_URL || 'ws://127.0.0.1:21122/cdap';

const devices = [
	{
		id: 'kestrel-ups-1',
		manifest: {
			manifest_version: '1.0',
			device: { name: 'Kestrel Freight UPS', type: 'network', vendor: 'Eaton', model: '9SX 3000', firmware: '3.1.0', location: 'Depot, server rack' },
			capabilities: ['telemetry'],
			heartbeat_interval_seconds: 15,
			widgets: [
				{ type: 'gauge', id: 'battery', label: 'Battery', unit: '%', min: 0, max: 100, precision: 0, value: 100, readonly: true },
				{ type: 'gauge', id: 'load', label: 'Load', unit: '%', min: 0, max: 100, precision: 0, value: 38, readonly: true },
				{ type: 'text', id: 'state', label: 'State', value: 'On line power', readonly: true }
			]
		}
	},
	{
		id: 'kestrel-server-room',
		manifest: {
			manifest_version: '1.0',
			device: { name: 'Kestrel Freight server room', type: 'iot', firmware: '2.4.1', location: 'Depot, server room' },
			capabilities: ['telemetry', 'commands'],
			heartbeat_interval_seconds: 15,
			widgets: [
				{ type: 'gauge', id: 'temp', label: 'Temperature', unit: '°C', min: 0, max: 45, precision: 1, value: 24.4, readonly: true },
				{ type: 'gauge', id: 'humidity', label: 'Humidity', unit: '%', min: 0, max: 100, precision: 1, value: 41, readonly: true },
				{ type: 'led', id: 'door', label: 'Door closed', value: true, readonly: true },
				{ type: 'text', id: 'status', label: 'Status', value: 'Normal', readonly: true },
				{ type: 'toggle', id: 'fan', label: 'Extra fan', group: 'Controls', value: false },
				{ type: 'slider', id: 'setpoint', label: 'Cooling set point', group: 'Controls', unit: '°C', min: 16, max: 28, step: 1, value: 22 }
			]
		}
	}
];

function connect({ id, manifest }) {
	const values = Object.fromEntries(manifest.widgets.filter((w) => 'value' in w).map((w) => [w.id, w.value]));
	const ws = new WebSocket(url, 'cdap-v1');
	const send = (type, payload, msgId) => ws.send(JSON.stringify({ type, payload, timestamp: new Date().toISOString(), ...(msgId ? { id: msgId } : {}) }));
	let beat;
	ws.onopen = () => send('auth', { method: 'user_password', username: 'admin', password, device_id: id, client_version: 'shots' });
	ws.onmessage = (event) => {
		const msg = JSON.parse(String(event.data));
		if (msg.type === 'auth_result') {
			if (!msg.payload.success) return console.error(id, 'auth failed:', msg.payload.error);
			send('register', { manifest });
		} else if (msg.type === 'registered') {
			send('bulk_update', { updates: Object.entries(values).map(([widget_id, value]) => ({ widget_id, value })) });
			beat = setInterval(() => send('heartbeat', { widget_values: values }), 15000);
			console.log(id, 'registered');
		} else if (msg.type === 'command') {
			const { command_id, widget_id, value } = msg.payload;
			if (widget_id in values && value !== undefined) values[widget_id] = value;
			send('command_response', { command_id, status: 'success', execution_time_ms: 5 });
			send('state_update', { widget_id, value: values[widget_id] });
		}
	};
	ws.onclose = () => {
		clearInterval(beat);
		setTimeout(() => connect({ id, manifest }), 3000);
	};
	ws.onerror = () => {};
}

for (const d of devices) connect(d);
