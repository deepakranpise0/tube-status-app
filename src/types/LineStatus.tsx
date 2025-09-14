export interface Line {
	$type: string;
	id: string;
	name: string;
	modeName: string;
	disruptions: Disruption[];
	created: string;
	modified: string;
	lineStatuses: LineStatus[];
	routeSections: RouteSection[];
	serviceTypes: ServiceType[];
	crowding: Crowding;
}

export interface Disruption {
	$type?: string;
	category?: string;
	description?: string;
	[key: string]: any;
}

export interface LineStatus {
	$type?: string;
	statusSeverity?: number;
	statusSeverityDescription?: string;
	reason?: string;
	[key: string]: any;
}

export interface RouteSection {
	$type?: string;
	name?: string;
	direction?: string;
	originationName?: string;
	destinationName?: string;
	[key: string]: any;
}

export interface ServiceType {
	$type: string;
	name: string;
	uri: string;
}

export interface Crowding {
	$type: string;
	passengerFlows?: PassengerFlow[];
}

export interface PassengerFlow {
	timeSlice?: string;
	value?: number;
}
