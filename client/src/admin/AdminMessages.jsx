import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Trash2,
  Eye,
  CheckCircle,
  Clock,
  LoaderCircle,
  X
} from "lucide-react";
import API from "../services/api";

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [error, setError] = useState("");

  const getConfig = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem("adminToken")}`
    }
  });

  const fetchMessages = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/contacts", getConfig());
      setMessages(response.data.contacts || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load messages."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

const handleStatus = async (id, status) => {
  try {
    await API.put(`/contacts/${id}`, { status }, getConfig());

    setMessages((prev) =>
      prev.map((message) =>
        message._id === id
          ? { ...message, status }
          : message
      )
    );

    setSelectedMessage((prev) =>
      prev?._id === id
        ? { ...prev, status }
        : prev
    );

  } catch (err) {
    setError(
      err.response?.data?.message || "Failed to update message."
    );
  }
};

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?")) {
      return;
    }

    try {
      await API.delete(`/contacts/${id}`, getConfig());
      setSelectedMessage(null);
      await fetchMessages();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete message."
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#080816] px-5 pb-16 pt-28 text-white md:px-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-purple-400">
            Portfolio Administration
          </p>

          <h1 className="text-3xl font-bold md:text-4xl">
            Contact Messages
          </h1>

          <p className="mt-2 text-gray-400">
            Manage messages received through your portfolio.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
            {error}
          </div>
        )}

        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#111126] p-5">
            <div className="flex items-center gap-3">
              <Mail className="text-purple-400" size={25} />
              <div>
                <p className="text-sm text-gray-400">Total Messages</p>
                <h2 className="text-2xl font-bold">{messages.length}</h2>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111126] p-5">
            <div className="flex items-center gap-3">
              <Clock className="text-yellow-400" size={25} />
              <div>
                <p className="text-sm text-gray-400">New Messages</p>
                <h2 className="text-2xl font-bold">
                  {messages.filter((m) => m.status !== "read").length}
                </h2>
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <LoaderCircle className="animate-spin text-purple-500" size={35} />
          </div>
        ) : messages.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#111126] py-16 text-center">
            <Mail className="mx-auto mb-4 text-purple-400" size={40} />
            <h3 className="text-xl font-semibold">No Messages Found</h3>
            <p className="mt-2 text-gray-400">
              Messages submitted through your contact form will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message) => (
              <motion.div
                key={message._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-white/10 bg-[#111126] p-5"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div className="min-w-0">
                    <div className="mb-2 flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-semibold">
                        {message.name}
                      </h3>

                      <span className={`rounded-full px-3 py-1 text-xs ${
                        message.status === "read"
                          ? "bg-green-500/10 text-green-400"
                          : "bg-yellow-500/10 text-yellow-400"
                      }`}>
                        {message.status || "new"}
                      </span>
                    </div>

                    <p className="text-sm text-gray-400">
                      {message.email}
                    </p>

                    <p className="mt-2 font-medium text-gray-200">
                      {message.subject}
                    </p>

                    <p className="mt-1 line-clamp-2 text-sm text-gray-500">
                      {message.message}
                    </p>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <button
                      onClick={() => {
                        setSelectedMessage(message);
                        if (message.status !== "read") {
                          handleStatus(message._id, "read");
                        }
                      }}
                      className="flex items-center gap-2 rounded-lg bg-purple-500/10 px-4 py-2 text-sm text-purple-400 hover:bg-purple-500/20"
                    >
                      <Eye size={16} />
                      View
                    </button>

                    <button
                      onClick={() => handleDelete(message._id)}
                      className="rounded-lg bg-red-500/10 p-2 text-red-400 hover:bg-red-500/20"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {selectedMessage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-[#111126] p-6">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold">Message Details</h2>
                <button onClick={() => setSelectedMessage(null)}>
                  <X className="text-gray-400 hover:text-white" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Name</p>
                  <p>{selectedMessage.name}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p>{selectedMessage.email}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Subject</p>
                  <p>{selectedMessage.subject}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Message</p>
                  <p className="whitespace-pre-wrap text-gray-300">
                    {selectedMessage.message}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedMessage(null)}
                className="mt-6 w-full rounded-xl bg-purple-600 py-3 font-semibold hover:bg-purple-700"
              >
                Close
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}