import SQLite from 'react-native-sqlite-2';
let db = SQLite.openDatabase({ name: 'EreadbackDatabase.db' })

export default class TableCreation {

    // Create Flights tables  ---------------------------------------------

    static async createLandingFlights() {

        db.transaction(function (txn) {

            txn.executeSql(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='LandingFlights'",
                [],
                function (tx, res) {
                    if (res.rows.length == 0) {
                        txn.executeSql(
                            'CREATE TABLE LandingFlights ( FlightId TEXT, AirlineLogo TEXT, AirlineName TEXT, Origin TEXT, Gate TEXT, FlightNo	TEXT, RegNo	TEXT, FlightDate TEXT, FlightTime TEXT, IsLir TEXT, LirStatus TEXT)',
                            []
                        );
                    }
                }
            );
        });
    }

    static async createFlights() {

        db.transaction(function (txn) {

            txn.executeSql(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='Flights'",
                [],
                function (tx, res) {
                    if (res.rows.length == 0) {
                        txn.executeSql(
                            'CREATE TABLE Flights ( FlightId TEXT, AirlineLogo TEXT, AirlineName TEXT, Origin TEXT, Gate TEXT, FlightNo	TEXT, RegNo	TEXT, FlightDate TEXT, FlightTime TEXT, IsLir TEXT, LirStatus TEXT)',
                            []
                        );
                    }
                }
            );
        });
    }

    // Delete Data form tables

    static async Delete_LandingFlights_data() {
        db.transaction(function (tx) {
            tx.executeSql(
                'DELETE FROM LandingFlights',
                [],
                (tx, results) => {

                }
            );
        });
    }

    static async Delete_Flights_data() {
        db.transaction(function (tx) {
            tx.executeSql(
                'DELETE FROM Flights',
                [],
                (tx, results) => {

                }
            );
        });
    }

    // Delete Flights tables

    static async DeleteLandingFlights() {
        db.transaction(function (tx) {
            tx.executeSql(
                'Drop Table IF EXISTS LandingFlights',
                [],
                (tx, results) => {

                }
            );
        });
    }

    static async DeleteFlights() {
        db.transaction(function (tx) {
            tx.executeSql(
                'Drop Table IF EXISTS Flights',
                [],
                (tx, results) => {

                }
            );
        });
    }


    // Create  FlightLIR  tables  -----------------------------------------------

    static async createLandingFlightLIR() {

        db.transaction(function (txn) {

            txn.executeSql(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='LandingFlightLIR'",
                [],
                function (tx, res) {

                    if (res.rows.length == 0) {
                        txn.executeSql(
                            'CREATE TABLE LandingFlightLIR ( FlightId TEXT, AirlineLogo TEXT, AirlineName TEXT, Origin	TEXT, Gate TEXT, Destination TEXT, FlightNo	TEXT, RegNo	TEXT, FlightDate TEXT, FlightStd TEXT, FlightEtd TEXT, IsNarrowBody	TEXT, LirVersion TEXT, PreparedBy TEXT, PreparedTime TEXT, PreparedTimeSent	TEXT, PhoneNo TEXT, AircraftType TEXT, Deck TEXT, SpecalInstructions TEXT, LoadingInstructions TEXT, Declarations TEXT, PrintBy	TEXT, Signature	TEXT, AircraftModel TEXT, BrsValidation TEXT, LirSource TEXT, IsAIEnableOn TEXT, IsNotificationAlert TEXT, IsAssistantScanMandatory TEXT, IsRejectionRemarkMandatory TEXT, LockingInstrunctionImage TEXT, MaxImage TEXT, ImageApproveReject TEXT, LockIcon TEXT, ImageIcon TEXT, IsCpt5Iamge TEXT, LoadCompletion TEXT, UNIQUE(FlightId))',
                            []
                        );
                    }
                }
            );
        });
    }

    static async createFlightLIR() {

        db.transaction(function (txn) {

            txn.executeSql(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='FlightLIR'",
                [],
                function (tx, res) {
                    if (res.rows.length == 0) {
                        txn.executeSql(
                            'CREATE TABLE FlightLIR ( FlightId TEXT, AirlineLogo TEXT, AirlineName TEXT, Origin TEXT, Gate TEXT, Destination TEXT, FlightNo TEXT, RegNo TEXT, FlightDate TEXT, FlightStd TEXT, FlightEtd TEXT, IsNarrowBody TEXT, LirVersion TEXT, PreparedBy TEXT, PreparedTime TEXT, PreparedTimeSent TEXT, PhoneNo TEXT, AircraftType TEXT, Deck TEXT, SpecalInstructions TEXT, LoadingInstructions TEXT, Declarations TEXT, PrintBy TEXT, Signature TEXT, AircraftModel TEXT, BrsValidation TEXT, LirSource TEXT, IsAIEnableOn TEXT, IsNotificationAlert TEXT, IsAssistantScanMandatory TEXT, IsRejectionRemarkMandatory TEXT, LockingInstrunctionImage TEXT, MaxImage TEXT, ImageApproveReject TEXT, LockIcon TEXT, ImageIcon TEXT, IsCpt5Iamge TEXT, LoadCompletion TEXT, UNIQUE(FlightId))',
                            []
                        );
                    }
                }
            );
        });
    }

    // Delete Data form tables

    static async Delete_LandingFlightLIR_data() {
        db.transaction(function (tx) {
            tx.executeSql(
                'DELETE FROM LandingFlightLIR',
                [],
                (tx, results) => {

                }
            );
        });
    }

    static async Delete_FlightLIR_data() {
        db.transaction(function (tx) {
            tx.executeSql(
                'DELETE FROM FlightLIR',
                [],
                (tx, results) => {

                }
            );
        });
    }

    // Delete FlightLIR tables

    static async DeleteLandingFlightLIR() {
        db.transaction(function (tx) {
            tx.executeSql(
                'Drop Table IF EXISTS LandingFlightLIR',
                [],
                (tx, results) => {

                }
            );
        });
    }

    static async DeleteFlightLIR() {
        db.transaction(function (tx) {
            tx.executeSql(
                'Drop Table IF EXISTS FlightLIR',
                [],
                (tx, results) => {

                }
            );
        });
    }


    // Create  Compartments  tables  -----------------------------------------------

    static async createLandingCompartments() {

        db.transaction(function (txn) {

            txn.executeSql(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='LandingCompartments'",
                [],
                function (tx, res) {
                    if (res.rows.length == 0) {
                        txn.executeSql(
                            'CREATE TABLE LandingCompartments ( FlightId TEXT, CompartmentNo TEXT, MaxWeight TEXT, LoadingPercentage TEXT, IsShowDoor TEXT, PositionOfDoor TEXT, NoOfColumns TEXT, VAlign TEXT, LeftMargin INTEGER, DoorWidth INTEGER, UNIQUE(FlightId, CompartmentNo))',
                            []
                        );
                    }
                }
            );
        });
    }

    static async createCompartments() {

        db.transaction(function (txn) {

            txn.executeSql(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='Compartments'",
                [],
                function (tx, res) {
                    if (res.rows.length == 0) {
                        txn.executeSql(
                            'CREATE TABLE Compartments ( FlightId TEXT, CompartmentNo TEXT, MaxWeight TEXT, LoadingPercentage TEXT, IsShowDoor TEXT, PositionOfDoor TEXT, NoOfColumns TEXT, VAlign TEXT, LeftMargin INTEGER, DoorWidth INTEGER, UNIQUE(FlightId, CompartmentNo))',
                            []
                        );
                    }
                }
            );
        });
    }

    // Delete Data form tables

    static async Delete_LandingCompartments_data() {
        db.transaction(function (tx) {
            tx.executeSql(
                'DELETE FROM LandingCompartments',
                [],
                (tx, results) => {

                }
            );
        });
    }

    static async Delete_Compartments_data() {
        db.transaction(function (tx) {
            tx.executeSql(
                'DELETE FROM Compartments',
                [],
                (tx, results) => {

                }
            );
        });
    }

    // Delete Compartments tables

    static async DeleteLandingCompartments() {
        db.transaction(function (tx) {
            tx.executeSql(
                'Drop Table IF EXISTS LandingCompartments',
                [],
                (tx, results) => {

                }
            );
        });
    }

    static async DeleteCompartments() {
        db.transaction(function (tx) {
            tx.executeSql(
                'Drop Table IF EXISTS Compartments',
                [],
                (tx, results) => {

                }
            );
        });
    }


    // Create  Locations  tables  -----------------------------------------------

    static async createLandingLocations() {

        db.transaction(function (txn) {

            txn.executeSql(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='LandingLocations'",
                [],
                function (tx, res) {
                    if (res.rows.length == 0) {
                        txn.executeSql(
                            'CREATE TABLE LandingLocations ( FlightId TEXT, CompartmentNo TEXT, LocationID TEXT, LocationNo	TEXT, LoadingStatus	TEXT, OldValue TEXT, FinalStatusBy TEXT, FinalStatusOn TEXT, LocationImage TEXT, IsLoaded TEXT, IsLocked TEXT, ContainerNo TEXT, Destination TEXT, Type TEXT, Weight TEXT, Pieces TEXT, Remarks TEXT, NoFitConfirm TEXT, LoadedBagCount TEXT, IsManualLoading TEXT, IsBroken TEXT, IsDoor TEXT, PendingImages TEXT, ApprovedImages TEXT, RejectedImages TEXT, LoadSequence TEXT, UpdatedOn TEXT, IsOperationClose TEXT, BOverride TEXT, IsCheckFlag TEXT, UNIQUE(FlightId, CompartmentNo, LocationNo))',
                            []
                        );
                    }
                }
            );
        });
    }

    static async createLocations() {

        db.transaction(function (txn) {

            txn.executeSql(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='Locations'",
                [],
                function (tx, res) {
                    if (res.rows.length == 0) {
                        txn.executeSql(
                            'CREATE TABLE Locations ( FlightId TEXT, CompartmentNo TEXT, LocationID TEXT, LocationNo TEXT, LoadingStatus TEXT, OldValue TEXT, FinalStatusBy TEXT, FinalStatusOn TEXT, LocationImage TEXT, IsLoaded TEXT, IsLocked TEXT, ContainerNo TEXT, Destination TEXT, Type TEXT, Weight TEXT, Pieces TEXT, Remarks TEXT, NoFitConfirm TEXT, LoadedBagCount TEXT, IsManualLoading TEXT, IsBroken TEXT, IsDoor TEXT, PendingImages TEXT, ApprovedImages TEXT, RejectedImages TEXT, LoadSequence TEXT, UpdatedOn TEXT, IsOperationClose TEXT, BOverride TEXT, IsCheckFlag TEXT, UNIQUE(FlightId, CompartmentNo, LocationNo))',
                            []
                        );
                    }
                }
            );
        });
    }

    // Delete Data form tables

    static async Delete_LandingLocations_data() {
        db.transaction(function (tx) {
            tx.executeSql(
                'DELETE FROM LandingLocations',
                [],
                (tx, results) => {

                }
            );
        });
    }

    static async Delete_Locations_data() {
        db.transaction(function (tx) {
            tx.executeSql(
                'DELETE FROM Locations',
                [],
                (tx, results) => {

                }
            );
        });
    }

    // Delete Locations tables

    static async DeleteLandingLocations() {
        db.transaction(function (tx) {
            tx.executeSql(
                'Drop Table IF EXISTS LandingLocations',
                [],
                (tx, results) => {

                }
            );
        });
    }

    static async DeleteLocations() {
        db.transaction(function (tx) {
            tx.executeSql(
                'Drop Table IF EXISTS Locations',
                [],
                (tx, results) => {

                }
            );
        });
    }


    // Create  Pallets  tables  -----------------------------------------------

    static async createLandingPallets() {

        db.transaction(function (txn) {

            txn.executeSql(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='LandingPallets'",
                [],
                function (tx, res) {
                    if (res.rows.length == 0) {
                        txn.executeSql(
                            'CREATE TABLE LandingPallets ( FlightId TEXT, CompartmentNo TEXT, LocationID TEXT, LocationNo TEXT, LoadingStatus TEXT, OldValue TEXT, FinalStatusBy TEXT, FinalStatusOn TEXT, LocationImage TEXT, IsLoaded TEXT, IsLocked TEXT, ContainerNo TEXT, Destination TEXT, Type TEXT, Weight TEXT, Pieces TEXT, Remarks TEXT, NoFitConfirm TEXT, IsManualLoading TEXT, IsBroken TEXT, IsDoor TEXT, PendingImages TEXT, ApprovedImages TEXT, RejectedImages TEXT, LoadSequence TEXT, UpdatedOn TEXT, IsOperationClose TEXT, BOverride TEXT, IsCheckFlag TEXT, UNIQUE(FlightId, CompartmentNo, LocationNo))',
                            []
                        );
                    }
                }
            );
        });
    }

    static async createPallets() {

        db.transaction(function (txn) {

            txn.executeSql(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='Pallets'",
                [],
                function (tx, res) {
                    if (res.rows.length == 0) {
                        txn.executeSql(
                            'CREATE TABLE Pallets ( FlightId TEXT, CompartmentNo TEXT, LocationID TEXT, LocationNo TEXT, LoadingStatus TEXT, OldValue TEXT, FinalStatusBy TEXT, FinalStatusOn TEXT, LocationImage TEXT, IsLoaded TEXT, IsLocked TEXT, ContainerNo TEXT, Destination TEXT, Type TEXT, Weight TEXT, Pieces TEXT, Remarks TEXT, NoFitConfirm TEXT, IsManualLoading TEXT, IsBroken TEXT, IsDoor TEXT, PendingImages TEXT, ApprovedImages TEXT, RejectedImages TEXT, LoadSequence TEXT, UpdatedOn TEXT, IsOperationClose TEXT, BOverride TEXT, IsCheckFlag TEXT, UNIQUE(FlightId, CompartmentNo, LocationNo))',
                            []
                        );
                    }
                }
            );
        });
    }

    // Delete Data form tables

    static async Delete_LandingPallets_data() {
        db.transaction(function (tx) {
            tx.executeSql(
                'DELETE FROM LandingPallets',
                [],
                (tx, results) => {

                }
            );
        });
    }

    static async Delete_Pallets_data() {
        db.transaction(function (tx) {
            tx.executeSql(
                'DELETE FROM Pallets',
                [],
                (tx, results) => {

                }
            );
        });
    }

    // Delete Pallets tables

    static async DeleteLandingPallets() {
        db.transaction(function (tx) {
            tx.executeSql(
                'Drop Table IF EXISTS LandingPallets',
                [],
                (tx, results) => {

                }
            );
        });
    }

    static async DeletePallets() {
        db.transaction(function (tx) {
            tx.executeSql(
                'Drop Table IF EXISTS Pallets',
                [],
                (tx, results) => {

                }
            );
        });
    }


    // Create  Baggages  tables  -----------------------------------------------

    static async createLandingBaggages() {

        db.transaction(function (txn) {

            txn.executeSql(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='LandingBaggages'",
                [],
                function (tx, res) {
                    if (res.rows.length == 0) {
                        txn.executeSql(
                            'CREATE TABLE LandingBaggages ( FlightId TEXT, ContainerNo TEXT, Destination TEXT, Location TEXT, CompartmentNo TEXT, Type TEXT, Weight TEXT, Pieces TEXT, Remarks TEXT, Deck TEXT, TrolleySource TEXT, UNIQUE(FlightId, Location))',
                            []
                        );
                    }
                }
            );
        });
    }

    static async createBaggages() {

        db.transaction(function (txn) {

            txn.executeSql(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='Baggages'",
                [],
                function (tx, res) {
                    if (res.rows.length == 0) {
                        txn.executeSql(
                            'CREATE TABLE Baggages ( FlightId TEXT, ContainerNo TEXT, Destination TEXT, Location TEXT, CompartmentNo TEXT, Type TEXT, Weight TEXT, Pieces TEXT, Remarks TEXT, Deck TEXT, TrolleySource TEXT, UNIQUE(FlightId, Location))',
                            []
                        );
                    }
                }
            );
        });
    }

    // Delete Data form tables

    static async Delete_LandingBaggages_data() {
        db.transaction(function (tx) {
            tx.executeSql(
                'DELETE FROM LandingBaggages',
                [],
                (tx, results) => {

                }
            );
        });
    }

    static async Delete_Baggages_data() {
        db.transaction(function (tx) {
            tx.executeSql(
                'DELETE FROM Baggages',
                [],
                (tx, results) => {

                }
            );
        });
    }

    // Delete Baggages tables

    static async DeleteLandingBaggages() {
        db.transaction(function (tx) {
            tx.executeSql(
                'Drop Table IF EXISTS LandingBaggages',
                [],
                (tx, results) => {

                }
            );
        });
    }

    static async DeleteBaggages() {
        db.transaction(function (tx) {
            tx.executeSql(
                'Drop Table IF EXISTS Baggages',
                [],
                (tx, results) => {

                }
            );
        });
    }


    // Create  BagTag  tables  -----------------------------------------------

    static async createLandingBagTag() {

        db.transaction(function (txn) {

            txn.executeSql(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='LandingBagTag'",
                [],
                function (tx, res) {
                    if (res.rows.length == 0) {
                        txn.executeSql(
                            'CREATE TABLE LandingBagTag (FlightId TEXT, CompartmentNo TEXT, LocationNo TEXT, BagTagNo TEXT, Destination TEXT, Type TEXT, BaggageClass TEXT, Weight TEXT, UNIQUE(BagTagNo))',
                            []
                        );
                    }
                }
            );
        });
    }

    static async createBagTag() {

        db.transaction(function (txn) {

            txn.executeSql(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='BagTag'",
                [],
                function (tx, res) {
                    if (res.rows.length == 0) {
                        txn.executeSql(
                            'CREATE TABLE BagTag (FlightId TEXT, CompartmentNo TEXT, LocationNo TEXT, BagTagNo TEXT, Destination TEXT, Type TEXT, BaggageClass TEXT, Weight TEXT, UNIQUE(BagTagNo))',
                            []
                        );
                    }
                }
            );
        });
    }

    // Delete Data form tables

    static async Delete_LandingBagTag_data() {
        db.transaction(function (tx) {
            tx.executeSql(
                'DELETE FROM LandingBagTag',
                [],
                (tx, results) => {

                }
            );
        });
    }

    static async Delete_BagTag_data() {
        db.transaction(function (tx) {
            tx.executeSql(
                'DELETE FROM BagTag',
                [],
                (tx, results) => {

                }
            );
        });
    }

    // Delete BagTag tables

    static async DeleteLandingBagTag() {
        db.transaction(function (tx) {
            tx.executeSql(
                'Drop Table IF EXISTS LandingBagTag',
                [],
                (tx, results) => {

                }
            );
        });
    }

    static async DeleteBagTag() {
        db.transaction(function (tx) {
            tx.executeSql(
                'Drop Table IF EXISTS BagTag',
                [],
                (tx, results) => {

                }
            );
        });
    }


    // Create  SpecialTags  tables  -----------------------------------------------

    static async createLandingSpecialTags() {

        db.transaction(function (txn) {

            txn.executeSql(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='LandingSpecialTags'",
                [],
                function (tx, res) {
                    if (res.rows.length == 0) {
                        txn.executeSql(
                            'CREATE TABLE LandingSpecialTags (FlightId TEXT, CompartmentNo TEXT, LocationNo TEXT, TagName TEXT, TagColor TEXT, UNIQUE(FlightId, CompartmentNo, LocationNo, TagName))',
                            []
                        );
                    }
                }
            );
        });
    }

    static async createSpecialTags() {

        db.transaction(function (txn) {

            txn.executeSql(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='SpecialTags'",
                [],
                function (tx, res) {
                    if (res.rows.length == 0) {
                        txn.executeSql(
                            'CREATE TABLE SpecialTags (FlightId TEXT, CompartmentNo TEXT, LocationNo TEXT, TagName TEXT, TagColor TEXT, UNIQUE(FlightId, CompartmentNo, LocationNo, TagName))',
                            []
                        );
                    }
                }
            );
        });
    }

    // Delete Data form tables

    static async Delete_LandingSpecialTags_data() {
        db.transaction(function (tx) {
            tx.executeSql(
                'DELETE FROM LandingSpecialTags',
                [],
                (tx, results) => {

                }
            );
        });
    }

    static async Delete_SpecialTags_data() {
        db.transaction(function (tx) {
            tx.executeSql(
                'DELETE FROM SpecialTags',
                [],
                (tx, results) => {

                }
            );
        });
    }

    // Delete BagTag tables

    static async DeleteLandingSpecialTags() {
        db.transaction(function (tx) {
            tx.executeSql(
                'Drop Table IF EXISTS LandingSpecialTags',
                [],
                (tx, results) => {

                }
            );
        });
    }

    static async DeleteSpecialTags() {
        db.transaction(function (tx) {
            tx.executeSql(
                'Drop Table IF EXISTS SpecialTags',
                [],
                (tx, results) => {

                }
            );
        });
    }

}