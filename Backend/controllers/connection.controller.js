import Connection from "../models/connections.js"
import User from "../models/user.js"

export const sendConnection = async (req, res) => {
    try {
        let { id } = req.params
        let sender = req.userId
        const user = await User.findById(sender)
        if (sender === id) {
            return res.status(400).json({ message: "You can't send connection request to yourself" })
        }
        if (user.connections.includes(id)) {
            return res.status(400).json({ message: "User already is your connection" })
        }
        let existingConnection = await Connection.findOne({
            sender,
            receiver: id,
            status: "pending"
        });

        if (existingConnection) {
            return res.status(400).json({ message: "request already exist" });
        }
        const newConnection = new Connection.create({
            sender,
            receiver: id,
            status: "pending"
        })
        return res.status(200).json({ message: "Connection sent successfully", newConnection });
    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const acceptConnection = async (req, res) => {
    try {
        let { connectionId } = req.params
        let connection = await Connection.findById(connectionId);

        if (!connection) {
            return res.status(400).json({
                message: "connection does not exist"
            });
        }
        if (connection.status != "pending") {
            return res.status(400).json({
                message: "request under process"
            });
        }
        connection.status = "accepted";
        await connection.save();
        await User.findByIdAndUpdate(req.userId, {
            $addToSet: { connection: connection.sender._id, },
        });

        await User.findByIdAndUpdate(connection.sender._id, {
            $addToSet: { connection: req.userId, },
        });
        return res.status(200).json({ message: "connection accepted", });
    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error" });
    }
}
export const rejectConnection = async (req, res) => {
    try {
        let { connectionId } = req.params
        let connection = await Connection.findById(connectionId);

        if (!connection) {
            return res.status(400).json({
                message: "connection does not exist"
            });
        }
        if (connection.status != "pending") {
            return res.status(400).json({
                message: "request under process"
            });
        }
        connection.status = "rejected";
        await connection.save();
        return res.status(200).json({ message: "connection rejected", });
    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

export const getConnectionStatus = async (req, res) => {
    try {
        const targetUserId = req.params.userId;
        const currentUserId = req.userId;

        let currentUser = await User.findById(currentUserId);

        if (currentUser.connection.includes(targetUserId)) {
            return res.json({ status: "disconnect" });
        }

        const pendingRequest = await Connection.findOne({
            $or: [
                { sender: currentUserId, receiver: targetUserId },
                { sender: targetUserId, receiver: currentUserId },
            ],
            status: "pending",
        });
        if (pendingRequest) {
            if (pendingRequest.sender.toString() === currentUserId.toString()) {
                return res.json({ status: "pending" });
            } else {
                return res.json({
                    status: "received",
                    requestId: pendingRequest._id
                });
            }
        }

        // if no connection or pending req found
        return res.json({ status: "Connect" });
    }

    catch (error) {
        return res.status(500).json({
            message: "getConnectionStatus error"
        });
    }
}

export const removeConnection = async (req, res) => {
    try {
        const myId = req.userId;
        const otherUserId = req.params.userId;

        await User.findByIdAndUpdate(myId, {
            $pull: {
                connection: otherUserId,
            },
        });

        await User.findByIdAndUpdate(otherUserId, {
            $pull: {
                connection: myId,
            },
        });

        res.json({
            message: "Connection removed successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: "removeConnection error",
        });
    }
};

export const getConnectionRequests = async (req, res) => {
  try {
    const userId = req.userId;

    const requests = await Connection.find({
      receiver: userId,
      status: "pending",
    }).populate(
      "sender",
      "firstName lastName email userName profileImage headline"
    );

    return res.status(200).json(requests);
  } catch (error) {
    console.error(
      "Error in getConnectionRequests controller:",
      error
    );

    return res.status(500).json({
      message: "Server error",
    });
  }
};

export const getUserConnections = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findById(userId).populate(
      "connection",
      "firstName lastName userName profileImage headline connections"
    );

    res.json(user.connection);
  } catch (error) {
    console.error(
      "Error in getUserConnections controller:",
      error
    );

    res.status(500).json({
      message: "Server error",
    });
  }
};
